CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread -I/usr/include/postgresql
LDLIBS  = -lpq -lrabbitmq -lsqlite3 -pthread
SOURCES = annotate_profile.cpp app_db.cpp audit_digest.cpp enrich_index.cpp normalize_bundle.cpp render_receipt.cpp server_main.cpp summarize_label.cpp tracking_poll.cpp validate_threshold.cpp
TARGET  = tracking_poll

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
