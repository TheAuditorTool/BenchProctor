# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class ScheduleReservations < Sinatra::Base
  before do
    halt 413 if request.content_length.to_i > 1_000_000
  end
  after do
    headers["X-Content-Type-Options"] = "nosniff"
  end

  error 500 do
    content_type :json
    JSON.generate({ error: "internal" })
  end
  post Mustermann.new("/reservations/schedule") do
    user_input = request.env["HTTP_REFERER"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = sprintf("%s", user_input)
    slot = data.to_s.delete_prefix("/")
    File.write("/var/uploads/" + slot, "data")
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
