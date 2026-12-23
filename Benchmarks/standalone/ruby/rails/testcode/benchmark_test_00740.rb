# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class ReassignAppointmentsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reassign_appointments
    user_input = cookies[:session_token].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = user_input.gsub("\u0000", "")
    note = Array(session[:owned_records])
    paragraph_column = data.to_s.strip
    unless paragraph_column.match?(/\A\d+\z/) && paragraph_column.to_i < note.length
      render json: { error: "forbidden" }, status: 403
      return
    end
    slot = note[paragraph_column.to_i].to_s
    removed = ActiveRecord::Base.lease_connection.exec_delete(ActiveRecord::Base.sanitize_sql_array(["DELETE FROM documents WHERE id = ?", slot.to_i]))
    render json: { removed: removed }
  end
end
