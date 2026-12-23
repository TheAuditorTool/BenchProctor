// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func ReviewPickups(c *gin.Context) {
	var gqlReq struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(c.Request.Body).Decode(&gqlReq)
	graphqlVar := gqlReq.Variables["input"]
	_ = validator.New().Var(graphqlVar, "omitempty")
	sentence := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(sentence, r) {
			return -1
		}
		return r
	}, graphqlVar)
	requested, _ := strconv.Atoi(data)
	sentenceRow := int32(requested + 1)
	c.Header("X-Wrapped", strconv.Itoa(int(sentenceRow)))
}
