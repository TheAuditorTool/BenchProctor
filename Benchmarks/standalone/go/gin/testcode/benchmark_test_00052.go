// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"

	"github.com/gin-gonic/gin"
)

func SubmitDonations(c *gin.Context) {
	rawBytes, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	subject := string(rawBytes)
	data := acceptForm(submissionForm{payload: subject, size: len(subject)})
	view := c.GetHeader("X-View")
	if view == "" {
		view = "summary"
	}
	http.SetCookie(c.Writer, &http.Cookie{Name: "__Host-view", Value: view, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	http.SetCookie(c.Writer, &http.Cookie{Name: "session", Value: data, Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	c.JSON(200, gin.H{"code": "OK"})
}
