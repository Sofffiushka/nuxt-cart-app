export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  
  // Имитация обработки заказа
  console.log('--- НОВЫЙ ЗАКАЗ ---')
  console.log('Товары:', body.items)
  console.log('Кол-во:', body.totalItems)
  console.log('Сумма:', body.totalPrice)
  console.log('Установка:', body.installation)
  console.log('-------------------')
  
  return {
    success: true,
    orderId: Math.floor(Math.random() * 100000),
    message: 'Заказ успешно получен сервером'
  }
})
