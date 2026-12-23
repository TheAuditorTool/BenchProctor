# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class RescheduleProposalsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reschedule_proposals
    user_input = request.body.read
    ActiveModel::Type::String.new.cast(user_input)
    data = user_input ? user_input : ''
    peer_field_value = (request.headers["X-Tag"] || "general").to_s
    unless peer_field_value =~ /\A[a-zA-Z0-9 _.%\-]+\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    piece = Float(data, exception: false).to_s
    $stderr.puts("action=" + piece.to_s)
    render json: { tag: peer_field_value, logged: true }
  end
end
