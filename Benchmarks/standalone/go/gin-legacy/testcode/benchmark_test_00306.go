// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"io/ioutil"
	"net/http"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func FinalizeContracts(c *gin.Context) {
	rawBytes, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	sentence := string(rawBytes)
	_ = (&yaml.Node{}).Encode(sentence)
	data := string(bytes.TrimSpace([]byte(sentence)))
	c.Header("Location", data)
	c.Status(http.StatusSeeOther)
}
