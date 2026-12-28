# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class PriceLeases < Sinatra::Base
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
  post Mustermann.new("/leases/price") do
    user_input = request.env["HTTP_USER_AGENT"].to_s
    parts = []
    user_input.to_s.split(',', -1).each { |token| parts << token.strip }
    data = parts.join(',')
    content_sheet = Float(data, exception: false).to_s
    Object.new.instance_eval(content_sheet.to_s)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
