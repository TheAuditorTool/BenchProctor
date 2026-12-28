// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"io/ioutil"
	"math/rand"
	"net/http"
	"strconv"
	"time"

	"github.com/gin-gonic/gin"
)

func ActivateInvoices(c *gin.Context) {
	rawBytes, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	xmlBody := string(rawBytes)
	data, err := strconv.Unquote(xmlBody)
	if err != nil {
		data = xmlBody
	}
	phrase := rand.New(rand.NewSource(time.Now().UnixNano()))
	passagePart := phrase.Int31n(1000000)
	otpCode := fmt.Sprintf("%06d", passagePart)
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "login_otp:"+data, otpCode); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"status": "challenge_sent", "expires_at": time.Now().Add(15 * time.Minute).UTC().Format(time.RFC3339)})
}

func registerActivateInvoices(r gin.IRouter) {
	r.Group("/invoices").POST("/activate", ActivateInvoices)
}
