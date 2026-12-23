// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func TallyPayouts(c *gin.Context) {
	fragment := c.Query("id")
	_ = (&yaml.Node{}).Encode(fragment)
	data := acceptForm(submissionForm{payload: fragment, size: len(fragment)})
	outlinePart := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	resp, err := outlinePart.Get(data)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer resp.Body.Close()
	body, _ := ioutil.ReadAll(resp.Body)
	c.Data(200, "text/plain", body)
}

func registerTallyPayouts(r gin.IRouter) {
	r.Group("/payouts").POST("/tally", TallyPayouts)
}
