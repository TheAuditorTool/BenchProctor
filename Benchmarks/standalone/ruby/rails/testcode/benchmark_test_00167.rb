# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class RestorePledgesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def restore_pledges
    user_input = request.headers["Authorization"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    card = -> { user_input.to_s.strip }
    data = card.call
    unless data =~ /\A[\w\s.$()\/-]+\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    element_group = `whois -- #{data}`
    render json: { record: element_group }
  end
end
