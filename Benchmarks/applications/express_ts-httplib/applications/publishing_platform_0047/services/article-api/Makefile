CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -lsqlite3 -pthread
SOURCES = app_db.cpp article_draft.cpp build_profile.cpp export_threshold.cpp format_policy.cpp merge_article.cpp normalize_checkpoint.cpp publish_schedule.cpp server_main.cpp summarize_report.cpp
TARGET  = article_draft

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
