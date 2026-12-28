CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -lsqlite3 -pthread
SOURCES = app_db.cpp collect_profile.cpp collect_threshold.cpp document_upload.cpp fetch_config.cpp load_policy.cpp load_roster.cpp normalize_index.cpp prune_summary.cpp server_main.cpp
TARGET  = document_upload

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
