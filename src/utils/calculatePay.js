// ============================================================================
// calculatePay.js  -  THE PAY CALCULATION LOGIC
// ----------------------------------------------------------------------------
// PURPOSE:
//   Keeps the math separate from the screen code. This function receives three
//   numbers and returns the four values the assignment asks for. Having it in
//   its own file makes it easy to read, test and explain in the interview.
//
// RULES (from the assignment):
//   hours <= 40 : pay = hours x rate            , overtimePay = 0
//   hours  > 40 : pay = 40 x rate               ,
//                 overtimePay = (hours - 40) x rate x 1.5
//   totalPay = pay + overtimePay
//   tax      = pay x taxRate      (NOTE: uses regular pay, not total pay)
// ============================================================================

const REGULAR_HOURS_LIMIT = 40; // hours paid at the normal rate
const OVERTIME_MULTIPLIER = 1.5; // overtime is paid at 1.5 x the hourly rate

/**
 * @param {number} hours    - hours worked
 * @param {number} rate     - hourly rate in dollars
 * @param {number} taxRate  - tax rate as a DECIMAL (e.g. 0.15 for 15%)
 * @returns {{pay: number, overtimePay: number, totalPay: number, tax: number}}
 */
export function calculatePay(hours, rate, taxRate) {
  let pay;
  let overtimePay;

  if (hours <= REGULAR_HOURS_LIMIT) {
    // No overtime: every hour is paid at the normal rate.
    pay = hours * rate;
    overtimePay = 0;
  } else {
    // Overtime: the first 40 hours are regular pay, the rest is overtime.
    pay = REGULAR_HOURS_LIMIT * rate;
    overtimePay = (hours - REGULAR_HOURS_LIMIT) * rate * OVERTIME_MULTIPLIER;
  }

  const totalPay = pay + overtimePay;
  const tax = pay * taxRate;

  return { pay, overtimePay, totalPay, tax };
}
