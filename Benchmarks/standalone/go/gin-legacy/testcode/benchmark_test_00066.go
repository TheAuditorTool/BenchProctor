// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"io/ioutil"
	"net/http"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ResumeDonations(c *gin.Context) {
	rawBytes, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	draft := string(rawBytes)
	_ = (&yaml.Node{}).Encode(draft)
	data := string(bytes.TrimSpace([]byte(draft)))
	excerptPiece := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	sentence, element := excerptPiece[data]
	if !element {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	c.Header("Location", sentence)
	c.Status(http.StatusSeeOther)
}
