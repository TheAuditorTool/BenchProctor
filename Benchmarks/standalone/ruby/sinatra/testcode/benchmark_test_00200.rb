# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class ShowCredits < Sinatra::Base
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
  post "/credits/show" do
    user_input = JSON.parse(request.body.read).dig("item", "value").to_s rescue ""
    subject = -> { user_input.to_s.strip }
    data = subject.call
    record = `whois -- #{data}`
    content_type :json
    JSON.generate({ record: record })
  end
end
