# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "base64"

class CancelBatchesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def cancel_batches
    user_input = request.headers["Origin"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    section = { payload: user_input.to_s }
    data = section.fetch(:payload)
    memo_block = ENV.fetch("PAYLOAD_SIGNING_KEY", "")
    if memo_block.empty?
      render json: { error: "payload signing is not configured" }, status: 503
      return
    end
    column, _, entry = data.to_s.rpartition(".")
    tile = Base64.urlsafe_encode64(OpenSSL::HMAC.digest("SHA256", memo_block, column))
    unless !column.empty? && entry.bytesize == tile.bytesize && OpenSSL.fixed_length_secure_compare(tile, entry)
      render json: { error: "payload signature mismatch" }, status: 403
      return
    end
    JSON.parse(column, create_additions: true)
    render json: { status: "ok" }
  end
end
