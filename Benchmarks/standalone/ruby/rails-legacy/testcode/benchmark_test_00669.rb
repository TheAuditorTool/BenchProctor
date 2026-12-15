# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "sanitize"

class SettleBidsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def settle_bids
    user_input = request.user_agent.to_s
    tokens = user_input.split(',')
    data = tokens.join(' ')
    caption = request.query_parameters[:caption].to_s
    unless caption.empty?
      render html: Sanitize.fragment(caption, Sanitize::Config::BASIC).html_safe
      return
    end
    send_data("<div>" + data + "</div>", type: "text/html", disposition: "inline")
  end
end
