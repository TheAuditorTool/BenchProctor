# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class DetailLessonsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def detail_lessons
    user_input = cookies[:session_token].to_s
    ActiveModel::Type::String.new.cast(user_input)
    normalize = lambda do |value|
      value.to_s.strip
    end
    data = normalize.call(user_input)
    peer_field_value = (request.query_parameters[:region] || "main").to_s
    peer_found = ActiveRecord::Base.with_connection { |column| column.select_values(ActiveRecord::Base.sanitize_sql_array(["SELECT name FROM regions WHERE code = ?", peer_field_value])) }
    updated = ActiveRecord::Base.with_connection { |conn| conn.exec_update(ActiveRecord::Base.sanitize_sql_array(["UPDATE users SET locked = 1 WHERE id = ?", data])) }
    render json: { region: peer_found, updated: updated }
  end
end
