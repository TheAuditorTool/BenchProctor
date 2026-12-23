# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "erb"
require "open-uri"

class ArchivePricesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def archive_prices
    user_input = request.referer.to_s
    ActiveModel::Type::String.new.cast(user_input)
    piece = { payload: user_input.to_s }
    data = piece.fetch(:payload)
    segment_entry = "https://cdn.railscdn.org/catalog/" + ERB::Util.url_encode(data.to_s)
    URI.open(segment_entry, redirect: false).read
    render json: { status: "ok" }
  end
end
