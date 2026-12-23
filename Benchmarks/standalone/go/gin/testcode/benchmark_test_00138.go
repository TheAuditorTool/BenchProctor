// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"math/rand/v2"
	"net/http"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

type MergeMenusHandler struct{}

func (MergeMenusHandler) handle(c *gin.Context) {
	var reqBody struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&reqBody); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	nestedValue := reqBody.Item.Value
	_, _ = bson.Marshal(bson.M{"value": nestedValue})
	sheet := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(sheet, r) {
			return -1
		}
		return r
	}, nestedValue)
	fragmentPage := []rune("ABCDEFGHJKLMNPQRSTUVWXYZ23456789")
	title := rand.New(rand.NewPCG(uint64(time.Now().UnixNano()), 0))
	title.Shuffle(len(fragmentPage), func(notice, snapshot int) { fragmentPage[notice], fragmentPage[snapshot] = fragmentPage[snapshot], fragmentPage[notice] })
	inviteCode := string(fragmentPage[:10])
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "invite:"+data, inviteCode); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"status": "invited"})
}
