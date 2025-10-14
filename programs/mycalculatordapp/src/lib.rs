use anchor_lang::prelude::*;

// foundation of where the house will be built
declare_id!("7SP8ghWCHXpuBdywmmS4cjeCWXrj8XhuPf42pj4kTSx4");

#[program]
pub mod mycalculatordapp {
    use super::*;

    //  creating new calculator and store the greeting blueprint
    pub fn create(ctx: Context<Create>, init_message: String) -> Result<()> {
        let calculator = &mut ctx.accounts.calculator;
        calculator.greeting = init_message;
        calculator.result = 0;
        calculator.remainder = 0;
        Ok(())
    }

    //  adding two number and store in the result blueprint
    pub fn add (ctx: Context<Addition>, num1: i64, num2: i64) -> Result<()>{
        let calculator = &mut ctx.accounts.calculator;
        calculator.result = num1 + num2;
        Ok(())
    }

    // substracting two number and store in the result blueprint
    pub fn sub (ctx: Context<Substraction>, num1: i64, num2: i64) -> Result<()> {
        let calculator = &mut ctx.accounts.calculator;
        calculator.result = num1 - num2;
        Ok(())
    }

    // multiplying two number and store in the result blueprint
    pub fn mult (ctx: Context<Multiply>, num1: i64, num2: i64) -> Result<()> {
        let calculator = &mut ctx.accounts.calculator;
        calculator.result = num1 * num2;
        Ok(())
    }

    // dividing two number and store in the result blueprint
    pub fn divide (ctx: Context<Divide>, num1: i64, num2: i64) -> Result<()> {
        let calculator = &mut ctx.accounts.calculator;
        calculator.result = num1 / num2;
        calculator.remainder = num1 % num2;
        Ok(())
    }
}
//  create a new calculator + someone to pay for it
#[derive(Accounts)]
pub struct Create<'info> {
    #[account(init, payer=user, space = Calculator::INIT_SPACE)]
    pub calculator: Account<'info, Calculator>,
    #[account(mut)]
    pub user : Signer<'info>,
    pub system_program: Program<'info, System>
}

//  Room needed to create the action of adding
#[derive(Accounts)]
pub struct Addition<'info> {
    #[account(mut)]
    pub calculator: Account<'info, Calculator>
}

// Room needed to create the action of substracting  
#[derive(Accounts)]
pub struct Substraction<'info> {
    #[account(mut)]
    pub calculator: Account<'info, Calculator>
}

// Room needed to create the action of multiplying
#[derive(Accounts)]
pub struct Multiply<'info> {
    #[account(mut)]
    pub calculator: Account<'info, Calculator>
}

// Room needed to create the action of Dividing
#[derive(Accounts)]
pub struct Divide<'info> {
    #[account(mut)]
    pub calculator: Account<'info, Calculator>
}

//  BluePrint for creating what will be store on Blockchain
#[account]
#[derive(InitSpace)]
pub struct Calculator {
    #[max_len(50)]
    pub greeting: String,
    pub result: i64,
    pub remainder: i64
}