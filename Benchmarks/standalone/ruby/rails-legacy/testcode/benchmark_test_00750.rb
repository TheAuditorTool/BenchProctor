# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class ShowEventsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def show_events
    user_input = request.referer.to_s
    ActiveModel::Type::String.new.cast(user_input)
    attrs = { value: user_input.to_s }
    data = attrs[:value]
    owned_records = Array(session[:owned_records])
    position = data.to_s.strip
    unless position.match?(/\A\d+\z/) && position.to_i < owned_records.length
      render json: { error: "forbidden" }, status: 403
      return
    end
    owned_record = owned_records[position.to_i].to_s
    removed = ActiveRecord::Base.connection.exec_delete(ActiveRecord::Base.sanitize_sql_array(["DELETE FROM documents WHERE id = ?", owned_record.to_i]))
    render json: { removed: removed }
  end
end
