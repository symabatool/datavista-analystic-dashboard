const slot = {
    doctor: "dr.Sana",
    time: "09:00",
    fee: 1500,
    booked: false

};
// 2. Take out doctor and time with destructuring
const { doctor, time } = slot;
console.log(doctor, time);

// 3. Print a sentence with a template string
console.log(`${doctor} is free at ${time}`);

// 4. Write an arrow function, feeLabel(fee)
const feeLabel = (fee) => `Rs ${fee}`;
console.log(feeLabel(slot.fee));

// 5. Copy the slot with booked set to true, print both
const bookedSlot = { ...slot, booked: true };
console.log(bookedSlot.booked, slot.booked);