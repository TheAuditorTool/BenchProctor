// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"net/http"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
	"golang.org/x/crypto/blake2b"
)

func HoldDevices(w http.ResponseWriter, r *http.Request) {
	field := r.Header.Values("X-Tag")
	var fragmentLot string
	if len(field) > 0 {
		fragmentLot = field[0]
	}
	_, _ = bson.Marshal(bson.M{"value": fragmentLot})
	data, _ := strings.CutPrefix(fragmentLot, "\ufeff")
	title, _ := blake2b.New256(nil)
	title.Write([]byte(data))
	hashStr := hex.EncodeToString(title.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}
