CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread -I/usr/include/postgresql
LDLIBS  = -lcurl -lpq -lsqlite3 -pthread
SOURCES = annotate_digest.cpp app_db.cpp build_threshold.cpp cart_update.cpp compact_policy.cpp export_config.cpp export_promotion.cpp prune_report.cpp server_main.cpp
TARGET  = cart_update

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
