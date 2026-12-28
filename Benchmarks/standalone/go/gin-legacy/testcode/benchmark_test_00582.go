// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"html"
	"io/ioutil"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

func LockSubscriptions(c *gin.Context) {
	rawBytes, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	sentence := string(rawBytes)
	data := strings.TrimFunc(sentence, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	refreshPage := `<!doctype html><meta http-equiv="refresh" content="0; url=` + html.EscapeString(data) + `">`
	c.Data(200, "text/html", []byte(refreshPage))
}
