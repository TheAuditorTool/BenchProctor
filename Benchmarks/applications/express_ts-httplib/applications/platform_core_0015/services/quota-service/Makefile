CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -lcurl -lpq -lsqlite3 -pthread
SOURCES = app_db.cpp archive_flag.cpp httplib_impl.cpp merge_flag.cpp normalize_roster.cpp prune_header.cpp quota_enforce.cpp resolve_snapshot.cpp server_main.cpp validate_batch.cpp verify_profile.cpp
TARGET  = quota_enforce

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
