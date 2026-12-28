// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"html"
	"io/ioutil"
	"net/http"

	"github.com/gin-gonic/gin"
)

func ActivateCourses(c *gin.Context) {
	rawBytes, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	rawBody := string(rawBytes)
	var data string
	if len(rawBody) > 0 {
		data = rawBody
	} else {
		data = "default"
	}
	processed := html.EscapeString(data)
	htmlOut := "<div>" + processed + "</div>"
	c.Data(200, "text/html", []byte(htmlOut))
}

func registerActivateCourses(r gin.IRouter) {
	r.Group("/courses").POST("/activate", ActivateCourses)
}
