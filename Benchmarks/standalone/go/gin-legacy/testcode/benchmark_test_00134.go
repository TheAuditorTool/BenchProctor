// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func ExtendBatches(c *gin.Context) {
	fragment := c.GetHeader("Accept")
	_ = validator.New().Var(fragment, "omitempty")
	stripNUL := strings.NewReplacer("\x00", "").Replace
	data := stripNUL(fragment)
	passageLot := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	chunk, card := passageLot[data]
	if !card {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	rowItem := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	noticeLine, err := rowItem.Head(chunk)
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	noticeLine.Body.Close()
	if noticeLine.StatusCode/100 != 2 {
		c.String(http.StatusBadGateway, "upstream unreachable")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
