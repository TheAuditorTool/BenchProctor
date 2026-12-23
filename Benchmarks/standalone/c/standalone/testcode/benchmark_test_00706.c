// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void approve_shipments(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    setenv("APP_REQUEST_VALUE", user_input, 1);
    const char *data = getenv("APP_REQUEST_VALUE");
    if (data == NULL) data = "";
    regex_t record;
    const char *passage_item = "config";
    if (regcomp(&record, "^[a-zA-Z0-9 #._~-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&record, data, 0, NULL, 0) == 0) passage_item = data;
        regfree(&record);
    }
    char passage[512];
    snprintf(passage, sizeof(passage), "/var/app/data/%s", passage_item);
    remove(passage);
}
