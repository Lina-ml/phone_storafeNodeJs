import Product from "../models/Product.js";
import fileService from "../services/fileService.js";

export default new (class ProductController {
  async getOne(req, res) {
    const { id } = req.params;
    const product = await Product.findById(id);
    res.json(product);
  }
  async CreateProduct(req, res) {
    try {
      const {
        brand,
        model,
        title,
        description,
        price,
        quantity,
        storage,
        color,
        screen,
        camera,
        battery,
        os,
        cpu,
        ram,
      } = req.body;
      // создаем массив для путей картинок //
      let imagesPath = [];
      if (req.files && req.files.images) {
        const files = Array.isArray(req.files.images)
          ? req.files.images
          : [req.files.images]; // проверяет массив у нас или нет

        // files.forEach(file => {
        //     let checkFile = fileService.saveFile(file)
        //     imagesPath.push(checkFile)
        // });
        for (const file of files) {
          let checkFile = await fileService.saveFile(file);
          imagesPath.push(checkFile);
        }
      }
      console.log(imagesPath, 9999999999999);

      const newProduct = await Product.create({
        brand,
        model,
        title,
        description,
        price,
        quantity,
        storage,
        color,
        specs: { screen, camera, battery, os, cpu, ram },
        images: imagesPath,
      });
      res.status(200).json(newProduct);
    } catch (err) {
      console.log("Ошибка при добавлении товара: " + err);
    }
  }
// коменты 
// async CreateProduct(req, res) {
//     try {
//       // Деструктурируем поля товара из тела запроса (req.body).
//       // Приходят как строки из multipart/form-data, т.к. есть файлы.
//       const {
//         brand,
//         model,
//         title,
//         description,
//         price,
//         quantity,
//         storage,
//         color,
//         screen,
//         camera,
//         battery,
//         os,
//         cpu,
//         ram,
//       } = req.body;
  
//       // создаем массив для путей картинок //
//       let imagesPath = [];
  
//       // Проверяем, что multer действительно положил файлы в поле "images".
//       // req.files может быть undefined, если файлов не было вовсе.
//       if (req.files && req.files.images) {
//         // multer возвращает массив, если файлов несколько,
//         // но объект — если загружен один файл. Приводим к массиву всегда.
//         const files = Array.isArray(req.files.images)
//           ? req.files.images
//           : [req.files.images]; // проверяет массив у нас или нет
  
//         // Закомментированный вариант с forEach не подходит:
//         // forEach не ждет await, поэтому saveFile не успел бы выполниться
//         // до Product.create, и в imagesPath оказались бы Promise'ы.
//         // files.forEach(file => {
//         //     let checkFile = fileService.saveFile(file)
//         //     imagesPath.push(checkFile)
//         // });
  
//         // Последовательно сохраняем каждый файл на диск/в хранилище
//         // и собираем возвращенные пути в массив.
//         for (const file of files) {
//           let checkFile = await fileService.saveFile(file);
//           imagesPath.push(checkFile);
//         }
//       }
  
//       // Отладочный вывод: убедиться, что пути к картинкам собраны корректно.
//       // TODO: убрать перед продакшеном.
//       console.log(imagesPath, 9999999999999);
  
//       // Создаем документ товара в MongoDB.
//       // Характеристики группируем во вложенный объект specs —
//       // это должно совпадать со схемой Product.
//       const newProduct = await Product.create({
//         brand,
//         model,
//         title,
//         description,
//         price,
//         quantity,
//         storage,
//         color,
//         specs: { screen, camera, battery, os, cpu, ram },
//         images: imagesPath, // массив путей к загруженным изображениям
//       });
  
//       // Отвечаем клиенту созданным товаром.
//       // Логичнее было бы 201 Created, а не 200.
//       res.status(200).json(newProduct);
//     } catch (err) {
//       // Логируем ошибку, но клиенту ответ НЕ отправляем —
//       // запрос "зависнет" до таймаута. Нужно добавить:
//       // res.status(500).json({ message: "Ошибка при добавлении товара" });
//       console.log("Ошибка при добавлении товара: " + err);
//     }
//   }




























  async GetProducts(req, res) {
    try {
      const products = await Product.find();
      res.status(200).json(products);
    } catch (err) {
      console.log("Ошибка при получении товаров: " + err);
    }
  }

  // async GetProduct(req , res){
  //     try {
  //         const {id} = req.params
  //         const product = await Product.findById(id)
  //         res.status(200).json(product)
  //     } catch (err) {
  //         console.log("Ошибка при получении товара: " + err);
  //     }
  // }

  async DeleteProduct(req, res) {
    try {
      const { id } = req.params;
      const product = await Product.findByIdAndDelete(id);
      res.status(200).json(product);
    } catch (err) {
      console.log("Ошибка при удалении товара: " + err);
    }
  }

  async UpdateProduct(req, res) {
    try {
      const { id } = req.params;
      const {
        brand,
        model,
        title,
        description,
        price,
        quantity,
        storage,
        color,
        screen,
        camera,
        battery,
        os,
        cpu,
        ram,
      } = req.body;

      const product = await Product.findByIdAndUpdate(id, {
        brand,
        model,
        title,
        description,
        price,
        quantity,
        storage,
        color,
        screen,
        camera,
        battery,
        os,
        cpu,
        ram,
      });

      if (product) {
        res.json(product);
      }
      res.send("Такой продукт не найден");
    } catch (err) {
      console.log("Ошибка при обновлении товара: " + err);
    }
  }
})();
