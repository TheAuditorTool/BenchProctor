# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class NotifyParcelsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def notify_parcels
    user_input = cookies[:session_token].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = "%s" % user_input
    matches = User.where(name: data).to_a
    render json: { matches: matches.size }
  end
end
