# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "stringio"

class UpdateWarrantiesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def update_warranties
    user_input = (ActiveRecord::Base.lease_connection.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:update_warranties"]))).to_s
    panel = ->(strip_lot) { strip_lot.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = panel.call(user_input)
    page = StringIO.new
    page.write("<section class=\"bio\">", data.to_s, "</section>")
    render html: (page.string).html_safe
  end

  def store_update_warranties
    ActiveRecord::Base.lease_connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:update_warranties", params[:draft].to_s]))
    render json: { saved: true }
  end
end
