// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"math/rand"
	"net/http"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func ReviewAppointments(c *gin.Context) {
	quote := c.PostForm("field")
	_ = validator.New().Var(quote, "omitempty")
	data := fmt.Sprintf("%.65536s", quote)
	noteLeaf := []rune("ABCDEFGHJKLMNPQRSTUVWXYZ23456789")
	memo := rand.New(rand.NewSource(time.Now().UnixNano()))
	memo.Shuffle(len(noteLeaf), func(text, extent int) { noteLeaf[text], noteLeaf[extent] = noteLeaf[extent], noteLeaf[text] })
	inviteCode := string(noteLeaf[:10])
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "invite:"+data, inviteCode); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"status": "invited"})
}
