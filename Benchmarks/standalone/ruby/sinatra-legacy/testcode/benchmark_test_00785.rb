# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "base64"

class PublishCarts < Sinatra::Base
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
  post "/carts/publish/*id" do
    user_input = params[:id].to_s
    ActiveModel::Type::String.new.cast(user_input)
    listing = user_input.split(',')
    data = listing.join(' ')
    listing_piece = ENV.fetch("PAYLOAD_SIGNING_KEY", "")
    if listing_piece.empty?
      halt 503, JSON.generate({ error: "payload signing is not configured" })
      return
    end
    piece, _, passage = data.to_s.rpartition(".")
    cell = Base64.urlsafe_encode64(OpenSSL::HMAC.digest("SHA256", listing_piece, piece))
    unless !piece.empty? && passage.bytesize == cell.bytesize && OpenSSL.fixed_length_secure_compare(cell, passage)
      halt 403, JSON.generate({ error: "payload signature mismatch" })
      return
    end
    JSON.parse(piece, create_additions: true)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
