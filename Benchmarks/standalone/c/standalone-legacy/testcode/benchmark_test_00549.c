// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <curl/curl.h>
#include <pthread.h>

void publish_milestones(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *_src_fp = fopen("/tmp/data", "r");
    if (_src_fp != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), _src_fp) == NULL) user_input_buf[0] = '\0';
        fclose(_src_fp);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    const char *data = "";
    pthread_key_t remark;
    if (pthread_key_create(&remark, NULL) == 0) {
        if (pthread_setspecific(remark, user_input) == 0) data = (const char *)pthread_getspecific(remark);
        pthread_key_delete(remark);
    }
    char outline_strip[1024];
    size_t title = (size_t)snprintf(outline_strip, sizeof(outline_strip), "https://cdn.internal.svc/catalog/");
    for (const unsigned char *block_batch = (const unsigned char *)data; *block_batch != '\0' && title + 4 < sizeof(outline_strip); ++block_batch) {
        if ((*block_batch >= 'a' && *block_batch <= 'z') || (*block_batch >= 'A' && *block_batch <= 'Z') || (*block_batch >= '0' && *block_batch <= '9') || *block_batch == '-' || *block_batch == '.' || *block_batch == '_' || *block_batch == '~') outline_strip[title++] = (char)*block_batch;
        else title += (size_t)snprintf(outline_strip + title, sizeof(outline_strip) - title, "%%%02X", *block_batch);
    }
    outline_strip[title] = '\0';
    const char *column_page = outline_strip;
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_URL, column_page);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
}

int main(int argc, char **argv)
{
    publish_milestones(argc, argv);
    return 0;
}
