# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "base64"
require "yaml"

class PriceWishlistsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def price_wishlists
    user_input = params[:id].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = user_input.to_s[0, 1_048_576]
    card = ENV.fetch("PAYLOAD_SIGNING_KEY", "")
    if card.empty?
      render json: { error: "payload signing is not configured" }, status: 503
      return
    end
    cell_record, _, title_card = data.to_s.rpartition(".")
    extent_tile = Base64.urlsafe_encode64(OpenSSL::HMAC.digest("SHA256", card, cell_record))
    unless !cell_record.empty? && title_card.bytesize == extent_tile.bytesize && OpenSSL.fixed_length_secure_compare(extent_tile, title_card)
      render json: { error: "payload signature mismatch" }, status: 403
      return
    end
    YAML.unsafe_load(cell_record)
    render json: { status: "ok" }
  end
end
