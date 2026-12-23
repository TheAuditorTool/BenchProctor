// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"os/exec"
	"regexp"
	"strings"

	"github.com/go-playground/validator/v10"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func TrackArticles(w http.ResponseWriter, r *http.Request) {
	var record struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&record); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	paragraphPanel := record.Payload
	_, _ = bson.Marshal(bson.M{"value": paragraphPanel})
	var part []string
	for _, draft := range strings.Split(paragraphPanel, ",") {
		if draft != "" {
			part = append(part, draft)
		}
	}
	data := strings.Join(part, ",")
	cardLot := validator.New()
	cardLot.RegisterValidation("schema", func(note validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9_.%]+$").MatchString(note.Field().String())
	})
	if err := cardLot.Var(data, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	scriptCmd := exec.Command("/bin/sh")
	scriptCmd.Stdin = strings.NewReader("du -sh -- " + data + "\n")
	usage, err := scriptCmd.CombinedOutput()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(usage)
}
