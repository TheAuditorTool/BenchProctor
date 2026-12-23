CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread -I/usr/include/postgresql
LDLIBS  = -lcurl -lhiredis -lpq -lsqlite3 -pthread
SOURCES = annotate_policy.cpp app_db.cpp delivery_dispatch.cpp export_index.cpp normalize_bundle.cpp publish_roster.cpp reconcile_config.cpp server_main.cpp summarize_roster.cpp
TARGET  = delivery_dispatch

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
