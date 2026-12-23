# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "cgi"

class RestoreJobsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def restore_jobs
    user_input = cookies[:session_token].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = CGI.unescape(user_input)
    peer_field_value = (request.query_parameters[:limit] || "20").to_s
    tile = Integer(peer_field_value, exception: false).to_s
    updated = ActiveRecord::Base.connection.exec_update(ActiveRecord::Base.sanitize_sql_array(["UPDATE users SET locked = 1 WHERE id = ?", data]))
    render json: { limit: tile, updated: updated }
  end
end
