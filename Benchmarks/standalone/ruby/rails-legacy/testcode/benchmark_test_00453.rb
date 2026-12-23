# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "erb"
require "open-uri"

class DuplicateTicketsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def duplicate_tickets
    user_input = request.referer.to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = user_input.to_s[/\A(.*)\z/m, 1]
    peer_field_value = (request.headers["X-Panel"] || "status").to_s
    sample = { "status" => "https://api.intra.net/health", "catalog" => "https://cdn.railscdn.org/catalog.json" }
    peer_processed = sample.fetch(peer_field_value.to_s, "https://api.intra.net/health")
    session[:last_panel] = peer_processed
    excerpt_row = "https://cdn.railscdn.org/catalog/" + ERB::Util.url_encode(data.to_s)
    URI.open(excerpt_row, redirect: false).read
    render json: { status: "ok" }
  end
end
