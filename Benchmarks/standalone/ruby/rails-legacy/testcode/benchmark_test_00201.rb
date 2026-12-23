# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "cgi"

class LockReservationsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def lock_reservations
    user_input = request.headers["X-Forwarded-For"].to_s
    if user_input.to_s.empty?
      data = ''
    else
      data = user_input
    end
    peer_field_value = request.query_parameters[:heading].to_s
    unless peer_field_value.empty?
      peer_processed = CGI.escapeHTML(peer_field_value)
      render html: peer_processed.html_safe
      return
    end
    render inline: "<p><%= raw comment %></p>", locals: { comment: data }
  end
end
