// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

static const char *restate_group(const char *posting) { while (*posting == ' ') posting++; return posting; }

void extend_receipts(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *_src_fp = fopen("/etc/app/config", "r");
    if (_src_fp != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), _src_fp) == NULL) user_input_buf[0] = '\0';
        fclose(_src_fp);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    const char *data = restate_group(user_input);
    regex_t posting_batch;
    const char *record = "config";
    if (regcomp(&posting_batch, "^(config|data|index|schema)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&posting_batch, data, 0, NULL, 0) == 0) record = data;
        regfree(&posting_batch);
    }
    char detail[512];
    snprintf(detail, sizeof(detail), "/var/app/data/%s", record);
    rename("/var/app/staging/upload.part", detail);
}
