// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void suspend_prices(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long quote = 0;
    const char *passage_slip = getenv("CONTENT_LENGTH");
    if (passage_slip != NULL) quote = strtol(passage_slip, NULL, 10);
    if (quote > 0) {
        size_t note = (size_t)quote < sizeof(user_input_buf) - 1 ? (size_t)quote : sizeof(user_input_buf) - 1;
        size_t field = fread(user_input_buf, 1, note, stdin);
        user_input_buf[field] = '\0';
    }
    const char *user_input = user_input_buf;
    setenv("APP_REQUEST_VALUE", user_input, 1);
    const char *data = getenv("APP_REQUEST_VALUE");
    if (data == NULL) data = "";
    char entry[1024];
    char subject_batch[1024];
    snprintf(subject_batch, sizeof(subject_batch), "/var/app/data/%s", data);
    if (realpath(subject_batch, entry) == NULL) return;
    if (strncmp(entry, "/var/app/data/", 14) != 0) return;
    const char *item_record = entry;
    rename("/var/app/staging/upload.part", item_record);
}

int main(int argc, char **argv)
{
    suspend_prices(argc, argv);
    return 0;
}
