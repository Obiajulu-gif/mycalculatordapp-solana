const assert = require('assert')
const anchor = require('@coral-xyz/anchor') // import the anchor framework
const { SystemProgram } = anchor.web3

describe('mycalculatordapp', () => {
  const provider = anchor.AnchorProvider.env(); // Connect to blockchain
  anchor.setProvider(provider) // use this connection setting here
  const calculator = anchor.web3.Keypair.generate() // create a test account

  // load the program
  const program = anchor.workspace.Mycalculatordapp 

  it('Create a calculator', async () => {
    // Setup: Generate accounts
    // Action: Call create function
    // Verify: Check greeting was set
    try {
      // wait for the create function to run this message
      await program.methods
        .create("Welcome to Solana")         // call your function
        .accounts({                          // use these specific account for this transaction
          calculator: calculator.publicKey, 
          user: provider.wallet.publicKey,
          systemProgram: SystemProgram.programId
        })
        .signers([calculator])              // who must approve or sign this transaction
        .rpc()                              // send this transaction to solana or execute this
  
      const account = await program.account.calculator.fetch(calculator.publicKey)
      // this is where the check is happening
      assert.ok(account.greeting === "Welcome to Solana")
    } catch (error) {
      console.error("Test Failed:", error)
      throw error
    }
  })

  it('Adds two number', async () => {
    // Setup: Use existing calculator
    // Action: Call add function
    // Verify: Check result is correct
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

  it('Substract two number', async () => {
    // Setup: Use existing calculator
    // Action: Call sub function
    // Verify: Check result is correct
    try {
      await program.methods
        .sub(new anchor.BN(5), new anchor.BN(2))
        .accounts({ calculator: calculator.publicKey })
        .rpc()
      const account = await program.account.calculator.fetch(calculator.publicKey)
      assert.ok(account.result.eq(new anchor.BN(3)))
    } catch (error) {
      console.error("Test Failed", error);
      throw error
    }
  })

  it('Multiply two number', async () => {
    // Setup: Use existing calculator
    // Action: Call mult function
    // Verify: Check result is correct
    try {
      await program.methods
        .mult(new anchor.BN(5), new anchor.BN(5))
        .accounts({ calculator: calculator.publicKey })
        .rpc()
      const account = await program.account.calculator.fetch(calculator.publicKey)
      assert.ok(account.result.eq(new anchor.BN(25)))
    } catch (error) {
      console.error("Test Failed", error);
      throw error
    }
  })

  
  it('Divide two number', async () => {
    
    try {
      await program.methods
        .divide(new anchor.BN(20), new anchor.BN(4))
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