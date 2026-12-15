// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func SummarizePeriods(c *gin.Context) {
	var reqBody struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&reqBody); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	nestedValue := reqBody.Item.Value
	_, _ = bson.Marshal(bson.M{"value": nestedValue})
	data := acceptForm(submissionForm{payload: nestedValue, size: len(nestedValue)})
	http.RedirectHandler(data, http.StatusFound).ServeHTTP(c.Writer, c.Request)
}

func registerSummarizePeriods(r gin.IRouter) {
	r.Group("/periods").POST("/summarize", SummarizePeriods)
}
