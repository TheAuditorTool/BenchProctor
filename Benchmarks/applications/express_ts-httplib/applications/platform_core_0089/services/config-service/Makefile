CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -lcurl -lsqlite3 -pthread
SOURCES = app_db.cpp audit_digest.cpp audit_quota.cpp collect_batch.cpp config_rollout.cpp fetch_quota.cpp merge_window.cpp rotate_batch.cpp server_main.cpp validate_snapshot.cpp
TARGET  = config_rollout

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
