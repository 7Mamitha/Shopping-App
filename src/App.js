
import React, { useState } from "react";
import "./App.css";

const initialProducts = [
  {
    id: 1,
    name: "Apples",
    price: 3,
    country: "Italy",
    stock: 10,
    image:
      "data:image/jpeg;base64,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",
  },
  {
    id: 2,
    name: "Oranges",
    price: 4,
    country: "Spain",
    stock: 3,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTy4BekmMhOcidLIwFvkIG0iZbW1rOXjBUNPg&s",
  },
  {
    id: 3,
    name: "Beans",
    price: 2,
    country: "",
    stock: 5,
    image:
      "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxAQEhMSEBMWFhUWFxcVGBcXFxgZGhYVFxUWFxUWFR0YHSghGholGxUVITEhJSkrLi4uFx8zODMtNygtLisBCgoKDg0OGxAQGy0mHyUtLS0tKy0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLf/AABEIAOEA4QMBEQACEQEDEQH/xAAbAAEAAgMBAQAAAAAAAAAAAAAABAUBAwYCB//EAD8QAAIBAgMFBQUGBQIHAQAAAAABAgMRBAUhBhIxQVEiYXGBkRMyobHBBxRCUnLRIzNikuFTsiQ0Q2OCg/AW/8QAGgEBAAMBAQEAAAAAAAAAAAAAAAECAwQFBv/EADARAQACAgEDAQYGAgIDAAAAAAABAgMRMQQSIUEFEyIyUWEUQnGBkaEj0TOxFVJi/9oADAMBAAIRAxEAPwD7iAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAxcDIAAB4qysm+hW06jY9ImBkkAAAAAAAAAAAAAAAAAAAAAAImKcop7l953suV7GWTcR8PKJYy/ESnFb6tLminT5bXj4uUVttMOhZ4n16ESMwldXQidj0SAHiok1ZlbRuNCNllXegudm4367rauY9Nbux/1/CtZ3CYdCwAAAAAAAAAAYuAuAuBkAAAAAAGAI2Lrxja/VGOXJFNbVmUbCTvUl33OfDP+WVK/MsjuavNSSSbZW06jciLls+y0uCdl+xh09t1lWs7TLnSsj4zGQpK83Yyy5qY43aVbWiOXL4vNMRipqlh3uRfFrjbnryPHt1Wbqb9mLxH1c1r2vPbDqMBhVSpxpx4RVvHqz2MOOMdIpHo6a17Y0kmqwAAAAAADDAi4nHwpa1LxX5mnZeLXAxyZ64/m/lWbRHLKx9Jx31OLj1TTHv8et7g7663tW1s1k32LJHHbq7Wn4WU5fojyzWqur70in4nJCvvJa1tFKOkkn5NFI9oWidTB76UyltHT4Ti14anRXr6/mheM0eqZQzihPhNLx0N6dXit6rxkrKVDEwlwkn5m0ZKzxK0WiWxMttLNyR4qVVHVuxWbRHKJmIV2MziMV2de85M3WVpHhnbLEcKylOdVub9359yOGvflnvtwyiZmdpeArxjUjBvtSu15G/TWiL9sz5bVr6rPE4+nT9+SR2ZeqxYvnlabxHKDjcfGaSg7p80c2fqYtERRne++E7AU92C79X5nXhr21aVjUImcZxCgrXvLkjn6vraYI+6mTJFXF1MTVxVSy7TfJcjwd5eryOTc3l22S5XGhDrJ8X9D6LpumrhrqOXZjp2wsjqaMgAAAAAAAAPMo3I0OdzDY/D1W5Rc6c3wcGoq/VxSs/M4svQYr7+rC2CtvKirZBmNH+XONRdb2foebf2f1FP+OfDKcN44VGOzjFYVpYim1fhqmc9o6jHOrSytNq8tdLbKm+XxJnLlj0O9PjtHQa7UfNx+th+K+tU98NtLNcNLVOHrb5MfiMfrGv2TuE6hKEtYKXk3b4mtLY7eYhaJTKat+Jr/wAm/kbResev9rJEasraSa9fqae9nXhO5aq8XLjU1M7zNvVE+fVCr4Of+ovNO5hauubK9r3ThurtTf8AtXxI79R/vwlHxOaU4e67y6R4+vEwv1EcVnc/b/aJv9FW61Sqru6b4R526yvwOW1Lfm5n0/2z8ytcth93pKN7tc3zb6no44nHT7tdvVbOpU1rO8rcm0Z266aR825TOXwp8HRrYyraF3+aXJIww9Pk6q+/7ZViby7/ACbKKeGjaOsnxl18OiPpum6amCuquymOKwsjpaMgAAAAAAAAAHmckuJEzoRK2Z0Ye9NLyZlbPjjmVZvEKPN9rqMOzSkpSfl6X4s4Oq9oRSNUjf3Y5M8R4hR18dQqJylHV6ttr4u54d8+PJO5idsJnbgtqMr+8yX3amk+c1on5/sdPTZ4p838Kaj0SMv2IglG9as9FvKMrK/Oz4JG1+q7/lrC0xtf4fDYHCdqSjvLm+1L1kc3fP5p/Y+GG6ntXGpLcw9J1H5v16GkTfXw1/kjJ9IW2HeNmu1uUl3dp/sW3l+sfsvHc91KNNfzas5O2vbsvG0bfMrPbX57f2ePVAxG0OHo3jBfQxnN6Ujas3iFHiNrZzk1Sjp1RExknzM6Z98zwjzx9Wb7cpa8optvzZnOPfPn9ZPM8r7LcLUik1Hcv11l5vqaUreviq8eOEjMMZTwtOU5vVerf7l4rqdV5TM6jbjsJtJVrNuTaXJf4+pXqMU61tSLzLrNntnq2Le/VvCl15y8L/M16T2bOSe63iGtMU25fRMBgadCKhSiopfHvb5s+jxYqYq9tI1DrrWK8JJqsyAAAAAAAAAAYbAr8Zm9Knxl8jly9Zix8yztkiqor7WUtd2N/V/Q4be1a/lqynNCnxu0kMRFw9jCfc0tO9u+hz5evteuprDO2Xfo53EYDetrFeGqXrxPI7/iZaSaeHpwSbqR83d/Fm8RGtrcJywUKq7U6jXRS3V8Fc0rMeprbCyDBQ7Uqab61JSl8G9TTviv2T219Wuvn2Hw63aaStySUY+iM5zzbxETP/SO+Ic3mW3S4b6XciY6fPkR3WlzmM2vi379/Dib19nX9YOy0oeHziVaW7QoTrTfi/W2iOiOjmsfFaIhMYnVZVs1mFTtV5xw0PyxSc/2RleuKvG5/Xg7dcO0y7KaGHj2bylzlN70n58vIzmKx5lOoac0zuFJWVnLpf5mV8njVSZchiKFTEzcq1eGr0jZ7sF0S5+JSc8RxVTlZZVlVGlLelOM7JtLddr8uZn+I3ZelIX+W7YVt2N1bjpaTsk7LkejHXZaeOWtrzSdRK9wu117b1Nv9Ka+Z1U9pT+aqYz/AFhbYbO4Tto49d7S2h04+sreeNfq1rkiUqWZUV+NGtupxRzZPvKmGxsar7PBc+vgRh6iuX5eFotE8Jh0pAAAAAA01pS/Crvv0RW2/RE79HPZ1FRX/EYmd3whTSivTi/NnndVqtf8t5/SGGT/AOpclVhGUmozWj58V434HhZMUd3jbna8VlKnG067t+SC1fRXbNKRWvqjtUuPymMNKUZbzskpT3rPnd21N79sxvXhE1huw2QYrTeqQSfHsSbt3K+vnY59UnxMSiKyt40cLh7OSTkuqTf7Ly9Snf2yv4jlHW11KlC02pSu9d21lyRes5Z32QvfLWeII7R4evHjCXkn621M8nvq/PX+mc2+rl9rctVam54W6kuNOD3lPuS4xfqjq6HNEX7bxz6ppFZlRZL9n2YVmpziqMeN6r18oq7Z7GTqMcRrbW2tah9Aw+wmCaisTFVpr8Tj7NacrRd2vFnn1zXrb4JmI/pStpr6uiwqw2HjuUowglyglFGd89Zn4p3JNtqnNdsMNSvGUovuRn3ZcnitfCN7cZmW31G7UG7dI6+rNKdBlnzKfdyraG0uHk25Jq/m/Vlr9FlhWay6DK83wlrqpF/rj+zOa2C1Z8weF5h84oP8VFeUiIj7f0RKW8+pJaTo/wBrNPeWjjX8J7iptLS3dKsb9Iw/yJyXnif6O5Xy2klJ9lTfwXyMbUyz5mZV7mzCY/fnGVSSsn7mrv434nNMxFomY2tWY35d9sziYSja/au2l0v0R73szqMd6635+jrpaHQpnrtGSQAAYAw5WI2KfG59CN1Bb3fyXmcGbr6VnVfLG2WI4cvjcxgm5yav14v4nkZc/dO5c823Llc9zHDTd917/wCe9mYxM28aZ2mFdg8pxOJtKlPdpX1qTvG3cktZPwOmuOtfNle208OrwmFpYWNnOUpc51LOb/SuEV8TDJliOPH/AG04VObbRqKaj2V1vq/FmdYvknVYVmduNr50p3c1V3eu5LXz6HZXpO3xGt/qn3c+rTSnhq2l/Vl7Rlx+Ygiuk7LNmIze9TqWS49fJr6lL9ZOtWhM8O3yb2eHjaK8ZP3peLOOued7mFYeM72soUFeU7dLa37jes5M3jHH7p5lzsts6uIdqFN2/NN2du5ItfpZj/kt5+xLxSxlSVbdrX3ZaWenEytSK03XmGe5iVNjPs3xEsRJRqRVB9pTm7tJ/htzaPTx+0qRjjcfE64yREeIW9H7NsPFXc5ztxlLsx8ktWc1/aOa3EREKzkmVLneGweFvGDTfctEaYb5ss+VdzKbkWV4adOM1hfvLk9bVZU1DTg0uJ1TljHHxpnxym4jZS73lBUu1fdpylOysrRe98zjydXE/LCsxt9T2S2Zwf3eDnh4ueqbn2ndc308D0unw47Ui0w6aUrMcOkpZZhqa7NKmvCKOnspHo07a/RX5zm2Hw0NIxlN6RhFLV9/RHN1PVYsFdz5+yl71rDlMsy54pydWEHUk7qy3VFeR5GLHPVWmZjljXV58w6VbN+y1ozen4Zc/BrVHVPsmMc92KfP0lr7r6LDJ8TVleNWDg49fxd67jt6TJltuuSutNYWh2pAAGuopPg7eVyJifREq/E5ZKqrVKsrdI2ivPqYXwzeNWlSaTPMqjE7NR/1J27rHLPs3H9ZZ+4hXTyPBwvvue8nxk/TuInpumxfNOlZx0jlVYrA4GMm91Td770tUvJcfA5Op6jDSNUjz9Wc9kcI2OzxLSny0Ttw/SuCPMtlvafDObOWzHN1rvzs/wD65fH09p86VmfqrMTtTQpx3YRu+r4s66dFktPmdL188QrqWevEycG1H8qbaU3+Xe4Rfe9Dqr0cY47trxSfVHr0q1Kf/KQg1zlBy17nfXxNa3pavi+0zeIhd5biMwa3vZWguCUVBPv1Zw5/w/Hd5/llOl3hs8hP+HWjuyfx8GclsUxG6+YRFo4dBk2X0JxcGoyi+MJq616PihivM23E+WlVTnv2fyjepl0rS50akrL/ANU+Hk/U9KL0v4vynsiVXVyDE0XSdZv2ja7CV0r9ZcLHJe1fNdaj7sprp2uHq2pTckpSpLhxb8Fz4nLjiZ3v0bRSe1Gq4Kvil2nOMXyVo6fql9EaVi1vM1RFZR6Oy+EpazULrr22/XQvOTJHzW1+iY8JEsbhKekXouStFfAx7q2n1k2r8TtPFdmjHe8FovM3rusfRXue8HnWKdopStx95pX8DWOsmtdJ7pXVKviZq0pOK631+LKX6nNfjxCe6W/B4CMn2Vd85P8Adk4Oli07n+ZRFduq2ehR3X7OW807SdrW9eR7PSe6mvwTt10pFYXB1rvO5rca87HskAAGGwNNTExS43vwS1b8Eik3iEbVuO+9VNKSVNdXZyflwRy5Zz38U8R/bO0WnhyuZbL4+bct6Mm+blZ/LTyPMt7O6ibd0zuXPbDeVPHJatOfs6yUnb3abcpeduCOXLgtS3brdvt5Z+7mJ8qzaOjKhaM4ey3uHB+ut7lfw2Sk/HH7IvHa4/H5fRWvtZSv7zsm14I7cWa0+O3SkaQp5RRfCMn4u3wNY6nJHLSMmuGaeCp0e1az7+XiJzXyeETeZbsJneJg0oRnUivwqMm/JpaEW6XFaN2mIkrXbtcJnbnStKE4vpOKuebkxxTdYmJ/RM1056s/4m9TpTqNa6RSSfizelN11NtK9rKzrGU6m81GC5xvf5FowYu3xMzKzsMj2o9pdSi1ZK7fuvwMp7scc7IsvsPmtKqrXjJdLp/ARknS/c1SwFNNzov2bestHJPT4FLXrWNx4/ZaLeNOfzx5nC27SdRN2vTkpeG8tHFeJeuKLRu10TFlDm2XZmt3ecE5a2UnJpf1WVkXivTY+fKs1mOW3KtmKstarlJ8f6fO5W2fc6x1Rp0lHB06cbTnFcrK30MZmbfPZLZSqQTtSi23+J/QrE1idVQnUqcnrN6d7svTmb1mI+ZKfgKbrdimm0+MnpbvRvhrbP8ADXj1XrFt6h1mVYOnRhuU+XF87957mDFXFXtq64TjZIAAAAAHlQS4IjQzYkaMTQ37dqSXNRdr+Znend6omNoLwyppqkoxvxfF+L6vxK1xRSNV8KduuHMbS5VRhSc1CM5SklUqziqk1HrFPv5LgY58eqeP3llekRG3zzMcBvO0W7cnZJ28OR4c3ik+J25pKOXvm0uV3xMbZYVSKOCw0HeSc5cm1e3hyInPeY1HiFo09V8wgvdV/H9uBSKWlO1Zi84UF22o92iNqdNNuDyosTtK3pTTfgmd9Oh1HxSntlHo4rFTfZilf8yTNZrhpHmSdLCjlleb3qtXd8LLyOe/UY48VrtG4+idDJsIrOpV3n3y/Yxnqcv5Y1+x3L3L8xpUbKk6jS6b1jCYvM91jadW2nd7qn6tL11JmsWneoW95LR/+qq1LwhuX4dlOb+HAv2TWD3kpFPDYqs96pJpPjvO3wRjaJsjnlPpYOjT953fqy0Y4j5pPENn3zdvuJRXUju7Z+FG1TPPUp605y14yTSfgO3zFtxJE6l1eAzXFOnelhZLdV1o9V014ndTN1OtUx6dNL2t6On2eh/D9o1JTqdqSk9U+nkev01Zim55lvC1OlIAAAAAAABqrzSTbdkuLImYiNyieHKZvn6V1T/uf0R5XUe0YrOqOa+b6OVxuPqTd279HLh5I8zJmyZJ+KWE2mVVONas3CinJ82kkkusmuCIxdNa8/DBETPCyy3YxRtUr1XKT1Sg+z6/iPZxdDSI+Ly2rhj1Vm0tGhQj2azvyikm3+xXJ0nT05LVrDhZxrzb9pVcU+S0fwMN46/JVjNojhJw+AprXclJ9Zf5Mr5bT6xCN7SXCy4Qiu9pFI3P1keYTj+Ge93U1f5F5xW9Y1+sp7ZbqVPEzdqeDm/6p7q/3MrNccc5P2hPZH1WVDJMzmvdp0143+CSRX/FHHdKdQ3x2RrNXrYtr9MUvmPeUiNxSP3Nwm4PZvA09Zp1ZdZty+HAr+ItPrr9IJstXio001TpqKXRJJGU2n0jau3P5ntIo6b28+kdS0Yst+Vdo+V5hUrttvcvw5+plmpXFO+ULLBbP4irJ3qw7m5Su/I16eMXUT292p+kta12v6GyGLXCrH4nXPsjf5msYZTaGQ46kuxPXunJL0I/8dmr8l5/letJq7bLKlRxtU96Nk3ylpxR6+Gb61fmG0JpukAAAAADDAr82zmhhY71aaj0XN+CMcmamP5pUteteXzvMtsp4qTUU4w5Jpt+NlxZ4/U5c2adVidOW97W4R8Ph6tVrdp1JP8ANNNJeF+Bni9n5LTuURjtLoMBsyverRc30btHzXM9PF0NK8+WtcMRyufuc4x3acVBdIpJfA7IrER4hrEa4c9meyuJqXdOtOnflF6ej09CtqfRWaz6OWxH2d4pzd8ReX/cdrrutyOa2GLT5nz92U4t8yix2ahQn/GrQduKpLVvpvM8vqb48fis7ljaIiW90MNypJ/qbb8zg95efVG22nQorX2MP7I/VExN55mf5NpkcTu+5BLu0XyHu9zvW07lI+9TbV7Kzuu46a4r24qmIliTqPnN+ptXo8srdlpZpYCtPSNObv3W+Z0U9n2nmVowz6rfCbO1nxgl4s6qdBjq0jDEN2L2KhXju1Y3XmdMYaRxC/u4UeL+yWnL+XUlDzuviRPT1lHuoeaH2bYij7tZS8Y/scmX2dS6k4Ia8RvYGpTjirxUnZSjqrnjZfZl8d9xPhFMEz6vpmU3dOLeunH5H0nT93u47uXRWJiPKeoo2WZsSMgAAAAAAw0BFhltFPe3IuT4yau35szjHWJ3pXthvVGP5V6F9LaZVNdAM7qJDdAboGjE4SFRWnGMl0auVtSLeJhWaxKqxWzGHn/0qa71FL5GNulxW5rCnuq/RX1NhKEuMpL9Lt8iv4PF/wCp7qrZQ2EwceKnL9VSb+paOmxR+VPuqrPD7O4Wn7tKPpf5mkYqRxC0UrHomxwFJcIR9C8REJ1DYsND8q9CUvUaSXID3YBYDIGGgI1fAUqjTqU4ytw3op28LlZrE8iRGNuBOh6JAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//Z",
  },
  {
    id: 4,
    name: "Cabbage",
    price: 1,
    country: "",
    stock: 8,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAdzFTPkJSxIqW0kXmJ_OECBh_v0TmY_AE4A&s",
  },
];

function App() {
  const [products, setProducts] = useState(initialProducts);
  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);

  const addToCart = (product) => {
    if (product.stock <= 0) return;

    setProducts(
      products.map((p) =>
        p.id === product.id ? { ...p, stock: p.stock - 1 } : p
      )
    );

    setCart([...cart, product]);
    setTotal((prev) => prev + product.price);
  };

  const restock = () => {
    setProducts(initialProducts);
    setCart([]);
    setTotal(0);
  };

  return (
    <div className="container">
      <h1>Product List</h1>

      {products.map((p) => (
        <div key={p.id} className="product">
          <img
            src={p.image}
            alt={p.name}
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = "https://via.placeholder.com/60";
            }}
          />
          <span>
            {p.name}:{p.price} Stock{p.stock}
          </span>
          <button onClick={() => addToCart(p)}>Submit</button>
        </div>
      ))}

      <h2>Cart Contents</h2>
      {cart.map((item, i) => (
        <p key={i}>
          {item.name}: ${item.price}
          {item.country && ` from ${item.country}`}
        </p>
      ))}

      <h2>CheckOut</h2>
      <button>CheckOut ${total}</button>

      {cart.map((item, i) => (
        <p key={i}>{item.name}:</p>
      ))}

      <div className="restock">
        <input
          type="text"
          value="http://localhost:1337/api/proc"
          readOnly
        />
        <button onClick={restock}>ReStock Products</button>
      </div>
    </div>
  );
}

export default App;