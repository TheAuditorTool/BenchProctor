# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "shellwords"

class PriceContracts < Sinatra::Base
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
  post "/contracts/price" do
    user_input = request.cookies["session_token"].to_s
    tokens = user_input.split(',')
    data = tokens.join(' ')
    extent = Shellwords.escape(data)
    memo_piece = `whois -- #{extent}`
    content_type :json
    JSON.generate({ record: memo_piece })
  end
end
