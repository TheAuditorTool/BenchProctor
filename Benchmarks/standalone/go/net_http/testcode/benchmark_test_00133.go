// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"fmt"
	"net/http"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
	"golang.org/x/crypto/md4"
)

func DetailStores(w http.ResponseWriter, r *http.Request) {
	section := r.Header.Get("Referer")
	_, _ = bson.Marshal(bson.M{"value": section})
	var relayBuilder strings.Builder
	fmt.Fprintf(&relayBuilder, "%s", section)
	data := relayBuilder.String()
	pageLot := md4.New()
	pageLot.Write([]byte(data))
	hashStr := hex.EncodeToString(pageLot.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}
