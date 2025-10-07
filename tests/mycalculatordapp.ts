const assert = require('assert')
const anchor = require('@coral-xyz/anchor')
const { SystemProgram } = anchor.web3

describe('mycalculatordapp', () => {
  const provider = anchor.AnchorProvider.env();
  anchor.setProvider(provider)
  const calculator = anchor.web3.Keypair.generate()

  // load the program
  const program = anchor.workspace.Mycalculatordapp 

  it('Create a calculator', async () => {

    try {
      await program.methods
        .create("Welcome to Solana")
        .accounts({
          calculator: calculator.publicKey,
          user: provider.wallet.publicKey,
          systemProgram: SystemProgram.programId
        })
        .signers([calculator])
        .rpc()
  
      const account = await program.account.calculator.fetch(calculator.publicKey)
      assert.ok(account.greeting === "Welcome to Solana")
    } catch (error) {
      console.error("Test Failed:", error)
      throw error
    }
  })

  it('Adds two number', async () => {
    try {
      await program.methods
        .add(new anchor.BN(2), new anchor.BN(3))
        .accounts({ calculator: calculator.publicKey })
        .rpc()
      
      const account = await program.account.calculator.fetch(calculator.publicKey)
      assert.ok(account.result.eq(new anchor.BN(5)))
    } catch (error) {
      console.error("Test Failed", error);
      throw error
    }
  })
})