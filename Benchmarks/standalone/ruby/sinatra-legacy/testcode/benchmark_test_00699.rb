# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"

class FinalizeShipments < Sinatra::Base
  enable :sessions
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
  post "/shipments/finalize" do
    user_input = request.env["HTTP_ORIGIN"].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    page = user_input.to_s.split(',', -1)
    listing_piece = []
    listing_piece << page.shift.strip until page.empty?
    data = listing_piece.join(',')
    summary = %w[true 1 yes on].include?(data.to_s.downcase) ? "true" : "false"
    session[:data] = summary.to_s
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
