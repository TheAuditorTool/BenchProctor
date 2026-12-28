# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"

class PinVendors < Sinatra::Base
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
  post "/vendors/pin" do
    user_input = params[:q].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    tokens = user_input.split(',')
    data = tokens.join(' ')
    unless data =~ /\A[a-zA-Z0-9_.%]+/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    record = `whois -- #{data}`
    content_type :json
    JSON.generate({ record: record })
  end
end
