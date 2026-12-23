# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "cgi"

class CloseReviewsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def close_reviews
    user_input = cookies[:session_token].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = CGI.unescape(user_input)
    peer_field_value = (request.query_parameters[:limit] || "20").to_s
    draft = Integer(peer_field_value, exception: false).to_s
    updated = ActiveRecord::Base.connection.exec_update("UPDATE users SET locked = 1 WHERE id = '" + data + "'")
    render json: { limit: draft, updated: updated }
  end
end
