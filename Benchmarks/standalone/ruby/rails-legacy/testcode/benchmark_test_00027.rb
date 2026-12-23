# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "sanitize"
require "cgi"

class SplitPromotionsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def split_promotions
    user_input = request.headers["X-Forwarded-Host"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    title = ->(record_item) { record_item.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = title.call(user_input)
    peer_field_value = request.headers["X-Title"].to_s
    unless peer_field_value.empty?
      peer_processed = Sanitize.fragment(peer_field_value, Sanitize::Config::BASIC)
      render html: peer_processed.html_safe
      return
    end
    processed = CGI.escapeHTML(data)
    send_data("<div>" + processed + "</div>", type: "text/html", disposition: "inline")
  end
end
