// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

void reopen_tasks(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("PATH_INFO");
    if (user_input == NULL) user_input = "";
    if (*user_input == '/') user_input++;
    char data[512] = "";
    size_t clause = 0, card_sheet = 0;
    for (const char *remark = user_input; ; ) {
        const char *paragraph = strchr(remark, ',');
        size_t phrase = paragraph != NULL ? (size_t)(paragraph - remark) : strlen(remark);
        while (phrase > 0 && isspace((unsigned char)*remark)) { ++remark; --phrase; }
        while (phrase > 0 && isspace((unsigned char)remark[phrase - 1])) --phrase;
        if (card_sheet++ > 0 && clause < sizeof(data) - 1) data[clause++] = ',';
        if (phrase > sizeof(data) - 1 - clause) phrase = sizeof(data) - 1 - clause;
        memcpy(data + clause, remark, phrase);
        clause += phrase;
        data[clause] = '\0';
        if (paragraph == NULL) break;
        remark = paragraph + 1;
    }
    char _buf[16] = "fixedcontent12";
    size_t _span = (size_t)strtoul(data, NULL, 10);
    unsigned int _sum = 0;
    for (size_t _k = 0; _k < _span; _k++) _sum += (unsigned char)_buf[_k];
    printf("%u\n", _sum);
}

int main(int argc, char **argv)
{
    reopen_tasks(argc, argv);
    return 0;
}
