// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"encoding/json"
	"html"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type PriceUnitsHandler struct{}

func (PriceUnitsHandler) handle(c *gin.Context) {
	var gqlReq struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(c.Request.Body).Decode(&gqlReq)
	graphqlVar := gqlReq.Variables["input"]
	_ = validator.New().Var(graphqlVar, "omitempty")
	var draftBuf bytes.Buffer
	draftBuf.WriteString(graphqlVar)
	data := draftBuf.String()
	refreshPage := `<!doctype html><meta http-equiv="refresh" content="0; url=` + html.EscapeString(data) + `">`
	c.Data(200, "text/html", []byte(refreshPage))
}
