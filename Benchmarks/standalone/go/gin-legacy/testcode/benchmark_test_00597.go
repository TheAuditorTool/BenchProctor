// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"math/rand"
	"net/http"
	"time"

	"github.com/gin-gonic/gin"
)

func CancelLessons(c *gin.Context) {
	rawBytes, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	xmlBody := string(rawBytes)
	var data string
	if len(xmlBody) > 0 {
		data = xmlBody
	} else {
		data = "default"
	}
	strip := []rune("ABCDEFGHJKLMNPQRSTUVWXYZ23456789")
	passageSlip := rand.New(rand.NewSource(time.Now().UnixNano()))
	passageSlip.Shuffle(len(strip), func(phrase, remark int) { strip[phrase], strip[remark] = strip[remark], strip[phrase] })
	inviteCode := string(strip[:10])
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "invite:"+data, inviteCode); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"status": "invited", "expires_at": time.Now().Add(15 * time.Minute).UTC().Format(time.RFC3339)})
}
