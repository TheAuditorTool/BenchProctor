CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -lcurl -lrabbitmq -lsqlite3 -pthread
SOURCES = app_db.cpp build_summary.cpp enrich_profile.cpp normalize_batch.cpp reconcile_digest.cpp render_snapshot.cpp retry_queue.cpp server_main.cpp verify_digest.cpp
TARGET  = retry_queue

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
