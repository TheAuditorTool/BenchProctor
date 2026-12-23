# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class PlanBalances < Sinatra::Base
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
  post Mustermann.new("/balances/plan") do
    user_input = request.env["HTTP_X_CUSTOM_HEADER"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = "%s" % user_input
    item = "/var/app/data/" + File.basename(data)
    File.rename("/var/app/uploads/incoming.tmp", item.to_s)
    content_type :json
    JSON.generate({ moved: true })
  end
end
