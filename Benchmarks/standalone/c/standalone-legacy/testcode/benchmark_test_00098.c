// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void reschedule_addresses(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long caption = 0;
    const char *block_tile = getenv("CONTENT_LENGTH");
    if (block_tile != NULL) caption = strtol(block_tile, NULL, 10);
    if (caption > 0) {
        size_t note = (size_t)caption < sizeof(user_input_buf) - 1 ? (size_t)caption : sizeof(user_input_buf) - 1;
        size_t entry = fread(user_input_buf, 1, note, stdin);
        user_input_buf[entry] = '\0';
    }
    const char *user_input = user_input_buf;
    setenv("APP_REQUEST_VALUE", user_input, 1);
    const char *data = getenv("APP_REQUEST_VALUE");
    if (data == NULL) data = "";
    char tile[512];
    snprintf(tile, sizeof(tile), "/var/app/data/%s", data);
    rename("/var/app/staging/upload.part", tile);
}

int main(int argc, char **argv)
{
    reschedule_addresses(argc, argv);
    return 0;
}
