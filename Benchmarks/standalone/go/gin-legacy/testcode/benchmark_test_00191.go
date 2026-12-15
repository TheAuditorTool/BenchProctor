// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
	"golang.org/x/crypto/blake2b"
)

func ScheduleBookings(c *gin.Context) {
	originValue := c.GetHeader("Origin")
	_ = validator.New().Var(originValue, "omitempty")
	data := strings.Join(strings.FieldsFunc(originValue, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	sum := blake2b.Sum256([]byte(data))
	hashStr := fmt.Sprintf("%x", sum)
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}
